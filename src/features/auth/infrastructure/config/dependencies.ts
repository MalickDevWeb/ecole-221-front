import { apiClient } from '@/shared/lib/apiClient';
import { ApiAuthRepository } from '../api/ApiAuthRepository';
import { InMemoryAuthRepository } from '../local/InMemoryAuthRepository';
import { createLoginUseCase } from '../../usecases/createLoginUseCase';

// En mode développement, on utilise souvent le mock pour l'instant
const isDevMock = import.meta.env.VITE_USE_MOCK !== 'false'; 

const authRepository = isDevMock ? new InMemoryAuthRepository() : new ApiAuthRepository(apiClient);

export const loginUseCase = createLoginUseCase(authRepository);
