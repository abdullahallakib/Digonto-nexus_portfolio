/**
 * Seeds MongoDB Atlas with the demo content shipped in lib/data/*.
 * Run with: npm run seed
 *
 * Safe to re-run — uses upserts keyed on slug/email so it won't create duplicates.
 */
import "dotenv/config";
import { connectDB } from "@/lib/db/connect";
import { Person } from "@/lib/db/models/person.model";
import { Service } from "@/lib/db/models/service.model";
import { Testimonial } from "@/lib/db/models/testimonial.model";
import { BlogPost, CaseStudy, PortfolioProject } from "@/lib/db/models/content.model";
import { Job } from "@/lib/db/models/career.model";
import { SiteSettings } from "@/lib/db/models/site-settings.model";

import { team } from "@/lib/data/team";
import { services } from "@/lib/data/services";
import { testimonials } from "@/lib/data/testimonials";
import { blogPosts } from "@/lib/data/blog";
import { caseStudies } from "@/lib/data/case-studies";
import { portfolioProjects } from "@/lib/data/portfolio";
import { jobs } from "@/lib/data/careers";

async function seed() {
  await connectDB();
  console.log("Connected to MongoDB. Seeding...");

  for (const person of team) {
    await Person.findOneAndUpdate({ slug: person.slug }, person, { upsert: true, new: true });
  }
  console.log(`Seeded ${team.length} people.`);

  for (const service of services) {
    await Service.findOneAndUpdate({ slug: service.slug }, service, { upsert: true, new: true });
  }
  console.log(`Seeded ${services.length} services.`);

  for (const testimonial of testimonials) {
    await Testimonial.findOneAndUpdate(
      { quote: testimonial.quote },
      testimonial,
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${testimonials.length} testimonials.`);

  for (const post of blogPosts) {
    const { author: _author, categories: _categories, tags: _tags, ...rest } = post;
    await BlogPost.findOneAndUpdate({ slug: post.slug }, { ...rest }, { upsert: true, new: true });
  }
  console.log(`Seeded ${blogPosts.length} blog posts.`);

  for (const cs of caseStudies) {
    const { author: _author, categories: _categories, tags: _tags, ...rest } = cs;
    await CaseStudy.findOneAndUpdate({ slug: cs.slug }, { ...rest }, { upsert: true, new: true });
  }
  console.log(`Seeded ${caseStudies.length} case studies.`);

  for (const project of portfolioProjects) {
    const { author: _author, categories: _categories, tags: _tags, ...rest } = project;
    await PortfolioProject.findOneAndUpdate({ slug: project.slug }, { ...rest }, { upsert: true, new: true });
  }
  console.log(`Seeded ${portfolioProjects.length} portfolio projects.`);

  for (const job of jobs) {
    await Job.findOneAndUpdate({ slug: job.slug }, job, { upsert: true, new: true });
  }
  console.log(`Seeded ${jobs.length} job postings.`);

  await SiteSettings.findOneAndUpdate(
    { siteName: "Digonto Nexus" },
    { siteName: "Digonto Nexus", tagline: "Building AI-Powered Software for Modern Businesses." },
    { upsert: true }
  );

  console.log("Seeding complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
