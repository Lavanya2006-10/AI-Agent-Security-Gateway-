const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');
const { getStore, isMemoryMode, saveStoreToDisk } = require('../config/db');

function createDualModel(modelName, collectionName, schemaDefinition) {
  let MongooseModel;
  try {
    const schema = new mongoose.Schema(schemaDefinition, { timestamps: true });
    MongooseModel = mongoose.models[modelName] || mongoose.model(modelName, schema);
  } catch (err) {
    // Schema creation fallback
  }

  return {
    get mongooseModel() {
      return MongooseModel;
    },

    async find(filter = {}, sort = {}, limit = null, skip = 0) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        let q = MongooseModel.find(filter);
        if (sort && Object.keys(sort).length > 0) q = q.sort(sort);
        if (skip) q = q.skip(skip);
        if (limit) q = q.limit(limit);
        return await q.exec();
      }

      const store = getStore();
      const list = store[collectionName] || [];
      let result = list.filter(item => {
        for (const [key, val] of Object.entries(filter)) {
          if (val === undefined) continue;
          if (typeof val === 'object' && val !== null) {
            if (val.$in && !val.$in.includes(item[key])) return false;
            if (val.$gte !== undefined && !(item[key] >= val.$gte)) return false;
            if (val.$lte !== undefined && !(item[key] <= val.$lte)) return false;
            if (val.$regex && !new RegExp(val.$regex, val.$options || 'i').test(item[key])) return false;
          } else if (item[key] !== val) {
            return false;
          }
        }
        return true;
      });

      if (sort && Object.keys(sort).length > 0) {
        const [sortKey, sortDir] = Object.entries(sort)[0];
        result.sort((a, b) => {
          const valA = a[sortKey];
          const valB = b[sortKey];
          if (sortDir === -1 || sortDir === 'desc') {
            return valA < valB ? 1 : valA > valB ? -1 : 0;
          }
          return valA > valB ? 1 : valA < valB ? -1 : 0;
        });
      }

      if (skip) result = result.slice(skip);
      if (limit) result = result.slice(0, limit);
      return JSON.parse(JSON.stringify(result));
    },

    async findOne(filter = {}) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        return await MongooseModel.findOne(filter).exec();
      }
      const results = await this.find(filter, {}, 1);
      return results.length > 0 ? results[0] : null;
    },

    async findById(id) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        return await MongooseModel.findById(id).exec();
      }
      const store = getStore();
      const list = store[collectionName] || [];
      const item = list.find(x => x._id === id || x.id === id);
      return item ? JSON.parse(JSON.stringify(item)) : null;
    },

    async create(data) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        return await MongooseModel.create(data);
      }
      const store = getStore();
      if (!store[collectionName]) store[collectionName] = [];
      const newItem = {
        _id: data._id || uuidv4(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      store[collectionName].unshift(newItem);
      saveStoreToDisk();
      return JSON.parse(JSON.stringify(newItem));
    },

    async insertMany(items) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        return await MongooseModel.insertMany(items);
      }
      const store = getStore();
      if (!store[collectionName]) store[collectionName] = [];
      const created = items.map(data => ({
        _id: data._id || uuidv4(),
        ...data,
        createdAt: data.createdAt || new Date(),
        updatedAt: data.updatedAt || new Date(),
      }));
      store[collectionName].push(...created);
      saveStoreToDisk();
      return JSON.parse(JSON.stringify(created));
    },

    async findByIdAndUpdate(id, updateData, options = { new: true }) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        return await MongooseModel.findByIdAndUpdate(id, updateData, options).exec();
      }
      const store = getStore();
      const list = store[collectionName] || [];
      const index = list.findIndex(x => x._id === id || x.id === id);
      if (index === -1) return null;
      const updated = {
        ...list[index],
        ...updateData,
        updatedAt: new Date(),
      };
      list[index] = updated;
      saveStoreToDisk();
      return JSON.parse(JSON.stringify(updated));
    },

    async updateOne(filter, updateData) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        return await MongooseModel.updateOne(filter, updateData).exec();
      }
      const item = await this.findOne(filter);
      if (!item) return { matchedCount: 0, modifiedCount: 0 };
      await this.findByIdAndUpdate(item._id, updateData);
      return { matchedCount: 1, modifiedCount: 1 };
    },

    async countDocuments(filter = {}) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        return await MongooseModel.countDocuments(filter).exec();
      }
      const results = await this.find(filter);
      return results.length;
    },

    async deleteMany(filter = {}) {
      if (!isMemoryMode() && MongooseModel && mongoose.connection.readyState === 1) {
        return await MongooseModel.deleteMany(filter).exec();
      }
      const store = getStore();
      if (Object.keys(filter).length === 0) {
        store[collectionName] = [];
        return { deletedCount: store[collectionName].length };
      }
      const initialLen = store[collectionName].length;
      store[collectionName] = store[collectionName].filter(item => {
        for (const [key, val] of Object.entries(filter)) {
          if (item[key] === val) return false;
        }
        return true;
      });
      return { deletedCount: initialLen - store[collectionName].length };
    }
  };
}

module.exports = { createDualModel };
