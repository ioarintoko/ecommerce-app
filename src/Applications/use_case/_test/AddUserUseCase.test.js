const AddUserUseCase = require('../AddUserUseCase.js');
const RegisterUser = require('../../../Domains/users/entities/RegisterUser');

describe('AddUserUseCase', () => {
  it('should orchestrate the register user action correctly', async () => {
    // Arrange
    const useCasePayload = {
      username: 'dicoding',
      fullname: 'Dicoding Indonesia',
      password: 'secret',
    };

    const encryptedPassword = 'encrypted_password';

    const mockUserRepository = {
      verifyAvailableUsername: jest.fn().mockResolvedValue(),
      addUser: jest.fn().mockImplementation((user) => ({
        id: 'user-123',
        username: user.username,
        fullname: user.fullname,
      })),
    };

    const mockPasswordHash = {
      hash: jest.fn().mockResolvedValue(encryptedPassword),
    };

    const useCase = new AddUserUseCase({
      userRepository: mockUserRepository,
      passwordHash: mockPasswordHash,
    });

    // Act
    const result = await useCase.execute(useCasePayload);

    // Assert
    expect(mockUserRepository.verifyAvailableUsername).toBeCalledWith(useCasePayload.username);
    expect(mockPasswordHash.hash).toBeCalledWith(useCasePayload.password);
    expect(mockUserRepository.addUser).toBeCalledWith(expect.any(RegisterUser));

    const expectedUser = new RegisterUser(useCasePayload);
    expectedUser.password = encryptedPassword;

    expect(result).toEqual({
      id: 'user-123',
      username: expectedUser.username,
      fullname: expectedUser.fullname,
    });
  });
});
