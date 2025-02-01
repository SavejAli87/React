
import axios from "axios";


const EMOLOYEE_S_API_BASE_URL = ""
class EmployeeService{
  saveEmployee(employee){
    return axios.post( EMOLOYEE_S_API_BASE_URL , employee)
  }
}

export default EmployeeService;