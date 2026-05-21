import { APIRequestContext } from '@playwright/test';
import { endpoints } from './endpoints';

export class ObjectsApi {
  constructor(private request: APIRequestContext) {}

  async createObject(collectionName: string, body: object) {
    return this.request.post(endpoints.objects.create(collectionName), {
      data: body,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  async updateObject(collectionName: string, id: string, body: object) {
    return this.request.put(endpoints.objects.update(collectionName, id), {
      data: body,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  async deleteObject(collectionName: string, id: string) {
    return this.request.delete(endpoints.objects.delete(collectionName, id));
  }

  async getObjectById(collectionName: string, id: string) {
    return this.request.get(endpoints.objects.getById(collectionName, id));
  }
}

