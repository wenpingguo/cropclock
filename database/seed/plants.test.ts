import assert from "node:assert/strict";
import { test } from "node:test";
import { seedPlants } from "./plants";
import { CARE_NOTES_MAX } from "@/lib/care-notes";
import { CARE_NOTES } from "./care-notes";
import { CARE_TEXT_ZH, PLANT_NAMES_ZH } from "./translations-zh";

test("every seeded plant and companion has a Chinese name", () => {
  for (const plant of seedPlants) {
    assert.ok(PLANT_NAMES_ZH[plant.name], `missing name for ${plant.name}`);
    for (const companion of plant.companionPlants ?? []) {
      assert.ok(PLANT_NAMES_ZH[companion], `missing companion ${companion}`);
    }
  }
});

test("every seeded care string has a Chinese translation", () => {
  for (const plant of seedPlants) {
    for (const text of [plant.soilType, plant.sunlight, plant.watering, plant.spacing]) {
      assert.ok(CARE_TEXT_ZH[text], `missing translation for "${text}"`);
    }
  }
});

test("every seeded plant has growing tips, with a Chinese tip for each English one", () => {
  const names = new Set(seedPlants.map((plant) => plant.name));
  for (const name of names) {
    const notes = CARE_NOTES[name];
    assert.ok(notes, `missing growing tips for ${name}`);
    assert.ok(notes.en.length > 0, `no tips for ${name}`);
    assert.equal(notes.zh.length, notes.en.length, `${name} has a different number of tips in Chinese`);
    for (const tip of [...notes.en, ...notes.zh]) {
      assert.ok(tip.trim() === tip && tip && !tip.includes("\n"), `${name} has a blank or multi-line tip`);
    }
    assert.ok([...notes.en, ...notes.zh].join("\n").length <= CARE_NOTES_MAX, `${name}'s tips are too long`);
  }
  for (const name of Object.keys(CARE_NOTES)) assert.ok(names.has(name), `tips for ${name}, which isn't seeded`);
});
