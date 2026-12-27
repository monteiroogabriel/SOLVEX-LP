import assert from "node:assert/strict";
import { test } from "node:test";
import {
  featuredProjectsFor,
  homeProjects,
  publishedProjects,
} from "../src/content/projects";

test("the homepage selects four unique published projects in order", () => {
  assert.equal(homeProjects.length, 4);
  assert.equal(new Set(homeProjects).size, 4);
  for (const slug of homeProjects) {
    assert.ok(
      publishedProjects.some((project) => project.slug === slug),
      slug,
    );
  }
  assert.deepEqual(
    featuredProjectsFor("es").map((project) => project.slug),
    homeProjects,
  );
});
