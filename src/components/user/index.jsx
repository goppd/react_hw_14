import { connect } from 'react-redux'
import styles from './styles.module.css'

function User({ name, status }) {
  return (
    <div className={styles.userCard}>
      <h2>User info</h2>
      <p>
        <b>Name:</b> {name || '-'}
      </p>
      <p>
        <b>Status:</b> {status || '-'}
      </p>
    </div>
  )
}
const mapStateToProps = (state) => ({
  name: state.name,
  status: state.status,
})
export default connect(mapStateToProps)(User)
