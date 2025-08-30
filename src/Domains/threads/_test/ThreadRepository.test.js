const ThreadRepository = require('../ThreadRepository');

describe('ThreadRepository interface', () => {
  it('should throw error when invoke addThread method', async () => {
    const threadRepository = new ThreadRepository();

    await expect(threadRepository.addThread({}))
      .rejects.toThrowError('THREAD_REPOSITORY.METHOD_NOT_IMPLEMENTED');
  });

  it('should throw error when invoke verifyAvailableThread method', async () => {
    const threadRepository = new ThreadRepository();

    await expect(threadRepository.verifyAvailableThread('thread-123'))
      .rejects.toThrowError('THREAD_REPOSITORY.METHOD_NOT_IMPLEMENTED');
  });

  it('should throw error when invoke getThreadById method', async () => {
    const threadRepository = new ThreadRepository();

    await expect(threadRepository.getThreadById('thread-123'))
      .rejects.toThrowError('THREAD_REPOSITORY.METHOD_NOT_IMPLEMENTED');
  });

  it('should throw error when invoke checkThreadExists method', async () => {
    const threadRepository = new ThreadRepository();

    await expect(threadRepository.checkThreadExists('thread-123'))
      .rejects.toThrowError('THREAD_REPOSITORY.METHOD_NOT_IMPLEMENTED');
  });
});
