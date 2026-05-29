export function PrivacyPage() {
  return (
    <section className="page-container py-10 sm:py-14">
      <div className="surface-card-strong p-8 sm:p-10">
        <span className="eyebrow">Legal</span>
        <h1 className="section-heading mt-5">Privacy</h1>
        <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600 dark:text-slate-300">
          <p>This demo privacy page is included so all footer links work correctly in the project.</p>
          <p>The platform stores account information, saved course lists, and learning progress related to the user profile.</p>
          <p>Progress and quiz results are used only to personalize the learning experience for the signed-in user.</p>
        </div>
      </div>
    </section>
  );
}
