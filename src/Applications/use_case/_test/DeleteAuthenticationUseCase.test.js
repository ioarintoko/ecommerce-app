const DeleteAuthenticationUseCase = require('../DeleteAuthenticationUseCase.js');

describe('DeleteAuthenticationUseCase', () => {
  it('should throw error if payload not contain refreshToken', async () => {
    // Arrange
    const useCase = new DeleteAuthenticationUseCase({ authenticationRepository: {} });

    // Act & Assert
    await expect(useCase.execute({})).rejects.toThrowError(
      'DELETE_AUTHENTICATION_USE_CASE.NOT_CONTAIN_REFRESH_TOKEN'
    );
  });

  it('should throw error if refreshToken is not a string', async () => {
    // Arrange
    const useCase = new DeleteAuthenticationUseCase({ authenticationRepository: {} });

    const payload = {
      refreshToken: 12345, // Not a string
    };

    // Act & Assert
    await expect(useCase.execute(payload)).rejects.toThrowError(
      'DELETE_AUTHENTICATION_USE_CASE.PAYLOAD_NOT_MEET_DATA_TYPE_SPECIFICATION'
    );
  });

  it('should orchestrate the delete token action correctly', async () => {
    // Arrange
    const mockAuthenticationRepository = {
      checkAvailabilityToken: jest.fn().mockResolvedValue(),
      deleteToken: jest.fn().mockResolvedValue(),
    };

    const useCase = new DeleteAuthenticationUseCase({
      authenticationRepository: mockAuthenticationRepository,
    });

    const payload = {
      refreshToken: 'valid-refresh-token',
    };

    // Act
    await useCase.execute(payload);

    // Assert
    expect(mockAuthenticationRepository.checkAvailabilityToken)
      .toHaveBeenCalledWith(payload.refreshToken);
    expect(mockAuthenticationRepository.deleteToken)
      .toHaveBeenCalledWith(payload.refreshToken);
  });
});
