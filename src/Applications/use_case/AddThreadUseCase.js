// src/Applications/use_case/AddThreadUseCase.js
const AddThread = require('../../Domains/threads/entities/AddThread');
// const AddThread = require('../../Domains/threads/entities/AddThread');

class AddThreadUseCase {
  constructor({ threadRepository }) {
    this._threadRepository = threadRepository;
  }

  async execute(useCasePayload, owner) {
    const addThread = new AddThread({ ...useCasePayload, owner });
    
    // Proses input thread dengan menambahkan id dan date
    const addedThread = new AddThread({
      ...addThread,
      owner: owner,
      id: `thread-${new Date().getTime()}`,  // atau sesuai logika pembuatan ID Anda
      date: new Date().toISOString(),
    });

    return this._threadRepository.addThread(addedThread);
  }
}

module.exports = AddThreadUseCase;
