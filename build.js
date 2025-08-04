import handlebars from "handlebars";
import fs from "fs-extra";
import path from "path";

// Folder paths
const templatesDir = path.resolve("templates");
const partialsDir = path.join(templatesDir, "partials");
const outDir = path.resolve("public");

// Ensure output dir exists
await fs.ensureDir(outDir);

// Register all partials from /partials
const partialFiles = await fs.readdir(partialsDir);
for (const file of partialFiles) {
  const name = path.parse(file).name;
  const content = await fs.readFile(path.join(partialsDir, file), "utf8");
  handlebars.registerPartial(name, content);
}

// Define pages to build
const pages = [
  {
    template: "index.hbs",
    output: "index.html",
    context: {
      title: "MedikOut",
      formPartial: "form-main",
    },
  },
  {
    template: "verify.hbs",
    output: "verify.html",
    context: {
      title: "MedikOut Verify",
      formPartial: "form-verify",
    },
  },
];

// Render and write each page
for (const page of pages) {
  const templatePath = path.join(templatesDir, page.template);
  const templateContent = await fs.readFile(templatePath, "utf8");
  const compiled = handlebars.compile(templateContent);
  const html = compiled(page.context);

  const outputPath = path.join(outDir, page.output);
  await fs.writeFile(outputPath, html);
  console.log(`✅ Built ${page.output}`);
}
