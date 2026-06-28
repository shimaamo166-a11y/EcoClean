import { saveData, getAllData, getDataById, deleteData } from '../database/storage.js';

export class Repository {
  constructor(storeName) {
    this.storeName = storeName;
  }

  async save(item) {
    await saveData(this.storeName, item);
    return item;
  }

  async list() {
    return getAllData(this.storeName);
  }

  async get(id) {
    return getDataById(this.storeName, id);
  }

  async remove(id) {
    return deleteData(this.storeName, id);
  }
}
