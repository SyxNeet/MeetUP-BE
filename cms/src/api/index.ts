import axiosInstance from '../utils/axios'
import {
    AuthApiFactory,
    FileApiFactory,
    ToursApiFactory,
    VendorApiFactory,
    GoogleMapApiFactory,
} from './generated/api'

const authApiFactory = AuthApiFactory(
    undefined,
    '',
    axiosInstance
)

// Cong thuc
export const loginApi = authApiFactory.authControllerSignIn
export const profileApi = authApiFactory.authControllerProfile


// Tour
const tourApiFactory = ToursApiFactory(
    undefined,
    '',
    axiosInstance
)
export const tourApiCreate = tourApiFactory.toursControllerCreate
export const tourApiUpdate = tourApiFactory.toursControllerUpdate
export const tourApiDelete = tourApiFactory.toursControllerDelete

// GoogleMap
const googleMapApiFactory = GoogleMapApiFactory(
    undefined,
    '',
    axiosInstance
)
export const findPlaceByTextApi = googleMapApiFactory.googleMapControllerFindAll


// Upload File
const fileApiFactory = FileApiFactory(
    undefined,
    '',
    axiosInstance
)
export const uploadFileApi = fileApiFactory.fileControllerUploadFile

const vendorApi = VendorApiFactory(
    undefined,
    '',
    axiosInstance
)
export const vendorListApi = vendorApi.vendorControllerFindAll