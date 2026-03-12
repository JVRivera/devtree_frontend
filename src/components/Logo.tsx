import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <div className="w-40 md:w-64 lg:w-80 block">
        <Link to={'/'} >
            <img src="/logo.svg" className="w-full block" />
        </Link>                    
    </div>
  )
}



