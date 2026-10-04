import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const version = process.env.FOUNDRY_VERSION || "14.367";
const dataPath = path.resolve(process.env.FOUNDRY_TEST_DATA || ".foundry-test-data");
const archiveName = `foundryvtt-${version}.zip`;
const archivePath = path.join(dataPath, "container_cache", archiveName);
const environment = { ...process.env };

if (!environment.FOUNDRY_RELEASE_URL && fs.existsSync(archivePath)) {
  environment.FOUNDRY_RELEASE_URL = `file:///data/container_cache/${archiveName}`;
  console.log(`Using cached Foundry ${version} release`);
}

const result = spawnSync("docker", [
  "compose", "--env-file", ".env", "-f", "compose.foundry-test.yml", "up", "-d", "--wait",
], { env: environment, stdio: "inherit" });

if (result.error) throw result.error;
process.exit(result.status ?? 1);
