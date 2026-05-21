export const endpoints = {
  objects: {
    create: (collectionName: string) =>
      `/collections/${collectionName}/objects`,

    update: (collectionName: string, id: string) =>
      `/collections/${collectionName}/objects/${id}`,

    delete: (collectionName: string, id: string) =>
      `/collections/${collectionName}/objects/${id}`,

    getById: (collectionName: string, id: string) =>
      `/collections/${collectionName}/objects/${id}`
  }
};