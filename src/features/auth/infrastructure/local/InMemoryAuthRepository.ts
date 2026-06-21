import type { AuthRepository } from '../../domain/port/AuthRepository';
import type { Utilisateur } from '../../domain/model/Utilisateur';
import { IdentifiantsInvalidesError } from '../../domain/exception/AuthExceptions';
import { ROLE_UTILISATEUR } from '@/shared/constants';

export class InMemoryAuthRepository implements AuthRepository {
  async login(email: string, motDePasse: string): Promise<{ utilisateur: Utilisateur; token: string }> {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simuler la latence réseau
    
    // Simuler une connexion réussie
    if (email === 'admin@ecole221.sn' && motDePasse === 'passer') {
      return {
        utilisateur: {
          id: 'usr-admin-01',
          nom: 'Sylla',
          prenom: 'Admin',
          email: 'admin@ecole221.sn',
          role: ROLE_UTILISATEUR.ADMIN,
        },
        token: 'fake-jwt-token-admin-12345',
      };
    }

    throw new IdentifiantsInvalidesError();
  }
}
