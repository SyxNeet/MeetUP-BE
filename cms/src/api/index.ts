import axiosInstance from '../utils/axios'
import {
    AuthApiFactory,
} from './generated/api'

const authApiFactory = AuthApiFactory(
    undefined,
    '',
    axiosInstance
)

// Cong thuc
export const loginApi = authApiFactory.authControllerSignIn
export const profileApi = authApiFactory.authControllerProfile

