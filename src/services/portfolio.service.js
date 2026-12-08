/* eslint-env browser */
// Portfolio content is local; articles and repository stars use public APIs.

import {
  achievements,
  certifications,
  educations,
  JobExperiences,
  projects,
  socialItems,
  technicalSkills,
  userData,
} from "@/data/portfolio.data";
import { AchievementClass } from "@/model/Achievement.model";
import { ArticleClass } from "@/model/Article.model";
import { CertificationClass } from "@/model/Certification.model";
import { EducationClass } from "@/model/Education.model";
import { ExperienceClass } from "@/model/Experience.model";
import { ProjectClass } from "@/model/Project.model";
import { UserInfoClass } from "@/model/User.model";

const STAR_CACHE_TTL = 60 * 60 * 1000;

// replace with your data fetch code to get data from database
export const PortfolioService = {
  async getProjectStarCount(url) {
    let repository;
    try {
      const parsed = new URL(url);
      if (parsed.origin !== "https://github.com") return null;
      const match = parsed.pathname.match(/^\/([\w-]+)\/([\w.-]+)\/?$/);
      if (!match) return null;
      repository = `${match[1]}/${match[2].replace(/\.git$/, "")}`.toLowerCase();
    } catch {
      return null;
    }

    const cacheKey = `portfolio-github-stars-v1:${repository}`;
    try {
      const cached = JSON.parse(globalThis.localStorage?.getItem(cacheKey) || "null");
      const age = Date.now() - cached?.fetchedAt;
      if (Number.isSafeInteger(cached?.count) && cached.count >= 0 &&
          Number.isFinite(cached.fetchedAt) && age >= 0 && age < STAR_CACHE_TTL) {
        return cached.count;
      }
    } catch {
      // Invalid or unavailable storage must not prevent fetching stars.
    }

    let count;
    try {
      const response = await fetch(`https://api.github.com/repos/${repository}`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!response.ok) return null;
      const data = await response.json();
      count = data?.stargazers_count;
      if (!Number.isSafeInteger(count) || count < 0) return null;
    } catch {
      return null;
    }

    try {
      globalThis.localStorage?.setItem(cacheKey, JSON.stringify({ count, fetchedAt: Date.now() }));
    } catch {
      // The fetched count remains usable when storage is blocked or full.
    }
    return count;
  },

  async getBlogArticles(username) {
    const query = new URLSearchParams({ username, order: "created_at desc" });
    const response = await fetch(`https://dev.to/api/articles?${query}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch articles (${response.status})`);
    }
    const articles = await response.json();
    if (!Array.isArray(articles)) {
      throw new Error("Invalid article response");
    }
    return articles
      .map((article) => new ArticleClass(article))
      .filter((article) => article.title && article.url)
      .sort((a, b) => b.reactionCount - a.reactionCount);
  },

  async getUserInfo() {
    return new UserInfoClass(userData);
  },

  async getSocialMediaItems() {
    return socialItems;
  },

  async getTechnicalSkills() {
    return technicalSkills;
  },

  async getCertifications() {
    return certifications.map(
      (certification) => new CertificationClass(certification)
    );
  },
  async getAchievements() {
    return achievements.map((achievement) => new AchievementClass(achievement));
  },

  async getEducationList() {
    return educations.map((education) => new EducationClass(education));
  },

  async getJobExperiences() {
    return JobExperiences.map((job) => new ExperienceClass(job));
  },

  async getProjects() {
    return projects.map((project) => new ProjectClass(project));
  },
};
