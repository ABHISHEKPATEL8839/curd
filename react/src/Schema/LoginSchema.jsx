import * as yup from 'yup'

let LoginSchema=yup.object({
    email:yup.string().email().required(),
    password:yup.string().required()

})
export default LoginSchema