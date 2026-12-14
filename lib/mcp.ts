import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { calculateQuantity, type QuantityInput } from "@/curriculum/calculate";
import { catalog, lessonBySlug, publicLesson, runPracticeCheck, runSearch } from "@/curriculum/index";
import { FORMULAS, GRADE_MAX, GRADE_MIN, MAX_RESULTS } from "@/curriculum/types";

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const formulaList = FORMULAS.map((formula) => `${formula.id} (${formula.expression}; needs ${formula.needs})`).join("; ");

function jsonResult(value: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(value) }] };
}

function errorResult(message: string) {
  return { isError: true as const, content: [{ type: "text" as const, text: message }] };
}

function failure(error: unknown) {
  return errorResult(error instanceof Error ? error.message : "The tool failed.");
}

export function buildMcpServer() {
  const server = new McpServer({ name: "bright-desk", version: "1.0.0" });

  server.registerTool(
    "list_topics",
    {
      title: "Topics and formulas",
      description:
        "The subjects, topics, lesson slugs, grades and formula ids Bright Desk teaches. "
        + "Call this once before search_lessons or calculate_quantity. "
        + `Grades run from ${GRADE_MIN} to ${GRADE_MAX}. Subjects are science and mathematics. `
        + "Science is Physics, topic Work, Force and Energy. Mathematics is Algebra, topic Number System and Powers.",
      annotations: READ_ONLY,
    },
    async () => jsonResult(catalog()),
  );

  server.registerTool(
    "search_lessons",
    {
      title: "Search lessons",
      description:
        "Search the lessons Bright Desk publishes. Call list_topics first to learn the accepted subjects and grades. "
        + "Send only the filters the student asked for, since each one narrows the results. "
        + `Returns at most ${MAX_RESULTS} lessons, best match first, each with its page url. `
        + "If nothing matches, relax a filter.",
      inputSchema: {
        text: z.string().max(80).optional().describe(
          "Words from the student's question, such as friction, joule or negative exponent. Leave it out to list lessons for a subject or grade.",
        ),
        subject: z.enum(["science", "mathematics"]).optional().describe(
          "science is Physics (Work, Force and Energy). mathematics is Algebra (Number System and Powers). Leave it out when the student names no subject.",
        ),
        grade: z.number().int().min(GRADE_MIN).max(GRADE_MAX).optional().describe(
          "School grade, a whole number from 5 to 8. Leave it out when the student names no grade.",
        ),
        limit: z.number().int().min(1).max(MAX_RESULTS).optional().describe(
          `How many lessons to return. Defaults to ${MAX_RESULTS} and cannot exceed ${MAX_RESULTS}.`,
        ),
      },
      annotations: READ_ONLY,
    },
    async ({ text, subject, grade, limit }) => {
      try {
        return jsonResult(runSearch({ text, subject, grade, limit }));
      } catch (error) {
        return failure(error);
      }
    },
  );

  server.registerTool(
    "get_lesson",
    {
      title: "Lesson details",
      description:
        "Everything Bright Desk publishes about one lesson: the explanation, formulas, worked examples, practice questions and warnings. "
        + "Use the slug returned by search_lessons or list_topics. Practice answers are not included; check those with check_practice.",
      inputSchema: {
        slug: z.string().min(1).max(80).describe("Lesson slug from search_lessons or list_topics, such as what-is-work"),
      },
      annotations: READ_ONLY,
    },
    async ({ slug }) => {
      const lesson = lessonBySlug(slug);
      if (!lesson) {
        return errorResult("No such lesson");
      }
      return jsonResult(publicLesson(lesson));
    },
  );

  server.registerTool(
    "calculate_quantity",
    {
      title: "Calculate a quantity",
      description:
        "Work one formula from the lessons. Call list_topics for the formula ids. "
        + "Send only the fields that formula needs. "
        + formulaList
        + ". integer_power takes a whole-number base from -12 to 12 and a whole-number exponent from -6 to 8. "
        + "weight and gravitational_potential_energy use g = 9.8. "
        + "work uses W = F × d only when the force and the distance point the same way.",
      inputSchema: {
        formula: z.enum([
          "weight",
          "force",
          "work",
          "kinetic_energy",
          "gravitational_potential_energy",
          "power",
          "integer_power",
        ]).describe("Formula id from list_topics"),
        massKg: z.number().min(0).max(100_000).optional().describe("Mass in kilograms. Needed for weight, force, kinetic_energy and gravitational_potential_energy."),
        accelerationMps2: z.number().min(-1_000).max(1_000).optional().describe("Acceleration in metres per second squared. Needed for force. A negative value is the opposite direction."),
        forceN: z.number().min(0).max(1_000_000).optional().describe("Force in newtons. Needed for work."),
        distanceM: z.number().min(0).max(1_000_000).optional().describe("Distance in metres, in the same direction as the force. Needed for work."),
        speedMps: z.number().min(0).max(1_000).optional().describe("Speed in metres per second. Needed for kinetic_energy."),
        heightM: z.number().min(0).max(100_000).optional().describe("Height in metres above the chosen zero. Needed for gravitational_potential_energy."),
        workJ: z.number().min(0).max(1_000_000_000).optional().describe("Work in joules. Needed for power."),
        timeS: z.number().gt(0).max(1_000_000).optional().describe("Time in seconds, greater than zero. Needed for power."),
        base: z.number().int().min(-12).max(12).optional().describe("Whole-number base. Needed for integer_power."),
        exponent: z.number().int().min(-6).max(8).optional().describe("Whole-number exponent. Needed for integer_power. A negative exponent means a reciprocal."),
      },
      annotations: READ_ONLY,
    },
    async (input) => {
      try {
        return jsonResult(calculateQuantity(input as QuantityInput));
      } catch (error) {
        return failure(error);
      }
    },
  );

  server.registerTool(
    "check_practice",
    {
      title: "Check a practice answer",
      description:
        "Check a student's answer to one practice question from a lesson. Use the practice id returned by get_lesson. "
        + "Call it when the student offers an answer. Do not mark an answer correct without this tool.",
      inputSchema: {
        lessonSlug: z.string().min(1).max(80).describe("slug from get_lesson"),
        practiceId: z.string().min(1).max(80).describe("practice id from get_lesson"),
        answer: z.string().min(1).max(120).describe("The student's answer, in their words"),
      },
      annotations: READ_ONLY,
    },
    async ({ lessonSlug, practiceId, answer }) => {
      try {
        return jsonResult(runPracticeCheck(lessonSlug, practiceId, answer));
      } catch (error) {
        return failure(error);
      }
    },
  );

  return server;
}
