export const endpoints = {
  objects: {
    create: () => `/objects`,
    update: (id: string) => `/objects/${id}`,
    delete: (id: string) => `/objects/${id}`,
    getById: (id: string) => `/objects/${id}`
  }
};