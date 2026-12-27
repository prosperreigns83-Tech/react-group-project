const ProfilePage = () => (
  <section className="profile-page">
    <div className="profile-card">
      <div className="profile-card-header">
        <div className="profile-person">
          <div className="profile-large-avatar">KA</div>
          <strong>Kabir Akinola</strong>
        </div>
        <button type="button" className="edit-profile-button">Edit profile</button>
      </div>

      <h2>Personal details</h2>
      <div className="profile-personal-grid">
        <div><span>First name</span><strong>Kabir</strong></div>
        <div><span>Last name</span><strong>Akinola</strong></div>
        <div><span>Country of residence</span><strong>United Kingdom</strong></div>
        <div><span>Email address</span><strong>kabirakinola@gmail.com</strong></div>
      </div>

      <h2 className="profile-limits-heading">Transaction limits</h2>
      <div className="profile-limits-grid">
        <div><span>Daily limit</span><strong>20,000 Uk</strong></div>
        <div><span>Yearly limit</span><strong>1,000,000 Uk</strong></div>
      </div>
    </div>
  </section>
)

export default ProfilePage
