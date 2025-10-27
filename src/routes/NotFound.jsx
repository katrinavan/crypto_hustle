import { Link } from 'react-router'
const NotFound = () => {
    return (
        <div className='not-found-page'>
            <p>There's nothing here!</p>
            <Link style={{ color: "white" }} to="/">
                Back to Home
            </Link>
        </div>
    )
}
export default NotFound;