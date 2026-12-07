export default function CollegeBar() {
  return (
    <div className="college-bar">
      <div className="college-inner !m-0 !max-w-none grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-3 sm:gap-5 sm:px-5 lg:px-8 2xl:px-12">
        <div className="college-logo justify-self-start">
          <img src="/iem-logo.jpg" alt="Institute of Engineering and Management logo" />
        </div>

        <div className="college-name min-w-0 text-center">
          <span>
            Institute of Engineering and Management (School of University of Engineering and
            Management), Kolkata
          </span>
        </div>

        <div className="college-logo justify-self-end">
          <img src="/uem-logo.jpg" alt="University of Engineering and Management logo" />
        </div>
      </div>
    </div>
  );
}