import {Rings} from 'react-loader-spinner'
import './index.css'

const Loader = () => (
  <div className="loader-container" data-testid="loader">
    <Rings color="#3E2723" height={90} width={90} />
  </div>
)

export default Loader
