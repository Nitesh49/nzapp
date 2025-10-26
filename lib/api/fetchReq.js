import authAxios from "./request"

export const fetchItemDetails = async (id) => {
    const response = await authAxios().get(`${id}`).then((res) => res.data).catch((err) => err);
    return response;
}

export const fetchUserLoginDetails = async (id, payload = {}) => {
  try {
    const res = await authAxios().post(`${id}`, payload);
    return res.data;
  } catch (err) {
    return err;
  }
}
