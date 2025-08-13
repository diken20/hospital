import './DoctorCard.css'
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom'
import moment from 'moment'


function DoctorCard({doctor}) {
  const navigate = useNavigate()

  const handleButton = (e) => {
    console.log(e.target.name)
    navigate('/doctors/123')
  }
  return (
    <>
      <div className="">
        <div className="doctor-page">
          <img className="img-fluid rounded-2" src={`http://localhost:5000/images/${doctor.doctor.img}`} alt="img" />
          <h5 className="px-3">{doctor.doctor.fullname}</h5>
          <p className=" text-secondary-emphasis mb-2 px-3">{doctor.doctor.specialist}</p>
          <p className=" text-secondary-emphasis mb-2 px-3">NRS. <span>{doctor.doctor.price}</span></p>
          
          <Link to={`/doctor/${doctor.id}`}><button className="btn btn-lg py-3 btn-outline-dark w-100"><span>Book Appointment</span> <i class="fa-solid fa-arrow-right"></i></button></Link>
        </div>
      </div>

    </>
  )
}

export default DoctorCard



