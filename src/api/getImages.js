import axios from "axios";

axios.defaults.baseURL = "https://api.unsplash.com";

const searchImages = async (query, page) => {
  const { data } = await axios("/search/photos", {
    params: {
      client_id: "qcPOs1SkRU_PC9T-vFhcKg1Re7-RMgf2vL1ac1PL7aI",
      query,
      page,
      per_page: 12,
    },
  });

  return data;
};
export default searchImages;
