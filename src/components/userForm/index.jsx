import { useState } from 'react'
import { connect } from 'react-redux'
import { setUserInfo } from '../../redux/actions'
import styles from './styles.module.css'

function UserForm({ setUserInfo }) {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setUserInfo({
      name: name.trim(),
      status: status.trim(),
    })
    setName('')
    setStatus('')
  }

  return (
    <form className={styles.userForm} onSubmit={handleSubmit}>
      <h2>Update User Info</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        placeholder="Status"
      />
      <button type="submit">Update</button>
    </form>
  )
}
export default connect(null, { setUserInfo })(UserForm)
