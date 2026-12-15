import { useMemo } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  MessageSquareText,
} from "lucide-react";

function formatDate(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString("en-IN")
    : "Date unavailable";
}

function SkillsEvidence({
  submissions = [],
  loading = false,
  error = "",
  onRetry,
}) {
  const categories = useMemo(() => {
    const grouped = new Map();
    const acceptedSubmissions = submissions.filter(
      (submission) =>
        submission.status === "Accepted" &&
        typeof submission.challenge?.category === "string" &&
        submission.challenge.category.trim(),
    );

    acceptedSubmissions.forEach((submission) => {
      const category = submission.challenge.category.trim();
      const projects = grouped.get(category) || [];
      projects.push(submission);
      grouped.set(category, projects);
    });

    return [...grouped.entries()].sort(([first], [second]) =>
      first.localeCompare(second),
    );
  }, [submissions]);

  return (
    <section className="skills-evidence-page">
      <header className="profile-page-heading">
        <div>
          <span className="eyebrow">PROOF, NOT CLAIMS</span>
          <h1>Skills &amp; Evidence</h1>
          <p>
            Challenge categories are verified only by accepted submissions.
          </p>
        </div>
        <span className="skills-evidence-count">
          <BadgeCheck size={17} />
          {loading
            ? "Loading evidence"
            : error
              ? "Evidence unavailable"
              : `${categories.length} verified skills`}
        </span>
      </header>

      {loading ? (
        <div className="skills-evidence-state" role="status" aria-live="polite">
          <p>Loading your accepted project evidence...</p>
        </div>
      ) : error ? (
        <div className="skills-evidence-state" role="alert">
          <h2>Evidence could not be loaded</h2>
          <p>{error}</p>
          <button
            type="button"
            className="auth-nav-button"
            onClick={onRetry}
          >
            Try again
          </button>
        </div>
      ) : categories.length === 0 ? (
        <div className="skills-evidence-state skills-evidence-empty">
          <BadgeCheck size={30} aria-hidden="true" />
          <h2>No verified skills yet</h2>
          <p>
            Once a challenge submission is accepted, its category and supporting
            project evidence will appear here.
          </p>
        </div>
      ) : (
        <div className="skills-evidence-list">
          {categories.map(([category, projects]) => (
            <section className="skills-evidence-category" key={category}>
              <header className="skills-evidence-category-heading">
                <div>
                  <span className="profile-verified-badge">
                    <BadgeCheck size={17} />
                    Verified skill
                  </span>
                  <h2>{category}</h2>
                </div>
                <span className="skills-project-count">
                  {projects.length} accepted project
                  {projects.length === 1 ? "" : "s"}
                </span>
              </header>

              <div className="skills-evidence-projects">
                {projects.map((submission) => (
                  <article
                    className="skills-evidence-project"
                    key={submission._id}
                  >
                    <div className="skills-evidence-project-heading">
                      <h3>
                        {submission.challenge?.title || "Accepted challenge"}
                      </h3>
                      <span>
                        <CalendarDays size={14} />
                        Submitted {formatDate(submission.submittedAt)}
                      </span>
                    </div>
                    {submission.description && (
                      <p className="skills-evidence-description">
                        {submission.description}
                      </p>
                    )}
                    <a
                      className="skills-evidence-repository"
                      href={submission.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View repository <ArrowUpRight size={15} />
                    </a>
                    {submission.feedback && (
                      <div className="skills-evidence-feedback">
                        <h4>
                          <MessageSquareText size={15} />
                          Reviewer feedback
                        </h4>
                        <p>{submission.feedback}</p>
                        {(submission.reviewedAt ||
                          submission.reviewedBy?.name) && (
                          <small>
                            Reviewed
                            {submission.reviewedBy?.name
                              ? ` by ${submission.reviewedBy.name}`
                              : ""}
                            {submission.reviewedAt
                              ? ` on ${formatDate(submission.reviewedAt)}`
                              : ""}
                          </small>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}

export default SkillsEvidence;
