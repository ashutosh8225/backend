import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaClient) {}

  async validateAdmin(username: string, password: string) {
    const user = await this.prisma.users.findUnique({
      where: { username },
    });
    if (!user) {
      return null;
    }
    if (user.role !== 'admin') {
      return null;
    }
    if (!user.is_active) {
      return { error: 'disabled', message: 'Account disabled. Contact admin.' };
    }
    // Check if blocked
    if (user.blocked_until && user.blocked_until > new Date()) {
      return { error: 'blocked', message: 'Account blocked for 15 minutes due to multiple failed logins.' };
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (isMatch) {
      // Reset login attempts and blocked_until on success
      await this.prisma.users.update({
        where: { username },
        data: { login_attempts: 0, blocked_until: null },
      });
      return user;
    } else {
      let attempts = user.login_attempts + 1;
      let updateData: any = { login_attempts: attempts };
      let errorMsg = 'Invalid credentials or not an active admin';
      if (attempts === 2) {
        updateData.blocked_until = new Date(Date.now() + 15 * 60 * 1000); 
        errorMsg = 'Account blocked for 15 minutes due to 2 failed logins.';
      }
      if (attempts >= 3) {
        updateData.is_active = false;
        errorMsg = 'Account disabled after 3 failed logins. Contact admin.';
      }
      await this.prisma.users.update({
        where: { username },
        data: updateData,
      });
      return { error: attempts >= 3 ? 'disabled' : 'blocked', message: errorMsg };
    }
  }
}
