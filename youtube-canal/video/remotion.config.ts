import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setCrf(20);
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);
// En este entorno hay un Chrome headless ya instalado. En tu ordenador, borra
// esta línea o déjala: si la ruta no existe, Remotion descarga el suyo.
const CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
import fs from "fs";
if (fs.existsSync(CHROME)) Config.setBrowserExecutable(CHROME);
