import { APIRequestContext } from '@playwright/test';
import { endpoints } from './endpoints';

export class ObjectsApi {
  constructor(private request: APIRequestContext) {}

  async createObject(body: object) {
    return this.request.post(endpoints.objects.create(), {
      data: body,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  async updateObject(id: string, body: object) {
    return this.request.put(endpoints.objects.update(id), {
      data: body,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  async deleteObject(id: string) {
    return this.request.delete(endpoints.objects.delete(id));
  }

  async getObjectById(id: string) {
    return this.request.get(endpoints.objects.getById(id));
  }
}