const summaryStats = [
  { label: 'Current courses', value: '6', detail: '2 in progress today', icon: '▦', tone: 'blue' },
  { label: 'Assignments due', value: '4', detail: 'Next: Algebra II', icon: '✓', tone: 'cyan' },
  { label: 'Overall grade', value: 'A-', detail: 'Up 2% this month', icon: '↗', tone: 'purple' },
  { label: 'Attendance', value: '96%', detail: 'Excellent attendance', icon: '◷', tone: 'green' },
]

const schedule = [
  { time: '8:30 AM', name: 'Advanced Mathematics', room: 'Room 204', tone: 'blue' },
  { time: '10:15 AM', name: 'World History', room: 'Room 118', tone: 'orange' },
  { time: '12:30 PM', name: 'Chemistry', room: 'Science Lab', tone: 'green' },
  { time: '2:00 PM', name: 'English Literature', room: 'Room 302', tone: 'purple' },
]

const courses = [
  { name: 'Advanced Mathematics', grade: 'A', progress: 78, tone: 'blue' },
  { name: 'World History', grade: 'B+', progress: 64, tone: 'orange' },
  { name: 'Chemistry', grade: 'A-', progress: 82, tone: 'green' },
  { name: 'English Literature', grade: 'A', progress: 71, tone: 'purple' },
]

export default function OverviewPage() {
  return (
    <div className="dashboard-body">
      <div className="page-heading">
        <div>
          <span className="welcome-label">STUDENT DASHBOARD</span>
          <h1>Good morning, Jordan!</h1>
          <p>Here’s what’s happening with your studies today.</p>
        </div>
        <button type="button" className="deposit-button"><span>＋</span> Join a class</button>
      </div>

      <section className="summary-grid" aria-label="Student summary">
        {summaryStats.map((stat) => (
          <article className={`summary-card summary-card--${stat.tone}`} key={stat.label}>
            <div className="summary-card-top"><span>{stat.label}</span><span className="summary-icon">{stat.icon}</span></div>
            <strong>{stat.value}</strong>
            <small>{stat.detail}</small>
          </article>
        ))}
      </section>

      <section className="school-grid">
        <article className="school-card schedule-card">
          <div className="section-heading">
            <div><h2>Today’s schedule</h2><p>Thursday, December 17</p></div>
            <button type="button">View calendar <span>→</span></button>
          </div>
          <div className="class-list">
            {schedule.map((item) => (
              <div className="class-row" key={item.name}>
                <time>{item.time}</time>
                <span className={`class-dot class-dot--${item.tone}`} />
                <div><strong>{item.name}</strong><small>{item.room}</small></div>
                <button type="button" aria-label={`Open ${item.name}`}>›</button>
              </div>
            ))}
          </div>
        </article>

        <article className="school-card activity-card">
          <div className="section-heading">
            <div><h2>Recent activity</h2><p>Latest updates</p></div>
          </div>
          <div className="activity-list">
            <div><span className="activity-icon blue">✓</span><div><strong>Assignment submitted</strong><small>Algebra II · 20 min ago</small></div></div>
            <div><span className="activity-icon green">A</span><div><strong>Grade posted</strong><small>Chemistry lab · 1 hour ago</small></div></div>
            <div><span className="activity-icon orange">!</span><div><strong>New announcement</strong><small>Science fair · 2 hours ago</small></div></div>
          </div>
        </article>
      </section>

      <section className="school-card courses-card">
        <div className="section-heading">
          <div><h2>Course progress</h2><p>Your classes this semester</p></div>
          <button type="button">View all courses <span>→</span></button>
        </div>
        <div className="course-grid">
          {courses.map((course) => (
            <article className="course-item" key={course.name}>
              <div className={`course-icon course-icon--${course.tone}`}>{course.name.charAt(0)}</div>
              <div className="course-info"><strong>{course.name}</strong><small>Fall semester</small></div>
              <div className="course-grade"><strong>{course.grade}</strong><small>Grade</small></div>
              <div className="course-progress"><span><i style={{ width: `${course.progress}%` }} /></span><small>{course.progress}% complete</small></div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
