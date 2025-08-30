class AddThreadResponse {
    constructor({ id, title, owner }) {
      if (!id || !title || !owner) {
        throw new Error('ADD_THREAD_RESPONSE.NOT_CONTAIN_NEEDED_PROPERTY');
      }
  
      this.id = id;
      this.title = title;
      this.owner = owner;
    }
  }
  
  module.exports = AddThreadResponse;
  