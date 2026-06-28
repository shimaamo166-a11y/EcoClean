import { Repository } from './Repository.js';
import { User } from '../models/User.js';
import { Report } from '../models/Report.js';
import { encryptValue, decryptValue } from '../utils/encryption.js';

export class AppService {
  constructor() {
    this.users = new Repository('users');
    this.reports = new Repository('reports');
    this.notifications = new Repository('notifications');
    this.settings = new Repository('settings');
  }

  async initializeSeed() {
    const users = await this.users.list();
    if (!users.length) {
      const demoUser = new User({
        id: 'demo-user',
        name: 'Noor',
        email: 'noor@example.com',
        password: encryptValue('Password123!'),
        coins: 540,
        level: 4,
        experience: 72,
        badges: ['First Report', 'Eco Hero'],
        achievements: ['5 Reports'],
        reports: 12,
        acceptedReports: 10,
        rejectedReports: 1,
        completedReports: 9,
        rank: 2,
      });
      await this.users.save(demoUser);
    }

    const reports = await this.reports.list();
    if (!reports.length) {
      const sampleReport = new Report({
        id: 'sample-report',
        userId: 'demo-user',
        description: 'Plastic bottles and cardboard near the waterfront.',
        category: 'mixed',
        priority: 'high',
        severity: 'moderate',
        tags: ['waterfront', 'plastic'],
        location: { lat: 24.4539, lng: 54.3773 },
        status: 'Accepted',
        ai: { confidence: 0.94, quantity: 'Medium', difficulty: 'Moderate', municipalityPriority: 'High', summary: 'High-volume mixed waste near public waterfront.' },
      });
      await this.reports.save(sampleReport);
    }
  }

  async login(email, password) {
    const users = await this.users.list();
    const user = users.find((entry) => entry.email === email);
    if (!user) return null;
    return decryptValue(user.password) === password ? user : null;
  }

  async register(userData) {
    const users = await this.users.list();
    if (users.some((user) => user.email === userData.email)) return null;
    const user = new User({ ...userData, password: encryptValue(userData.password) });
    await this.users.save(user);
    return user;
  }

  async createReport(payload) {
    const report = new Report(payload);
    await this.reports.save(report);
    return report;
  }

  async listReports() {
    return this.reports.list();
  }

  async listUsers() {
    return this.users.list();
  }

  async listNotifications() {
    return this.notifications.list();
  }

  async saveNotification(notification) {
    await this.notifications.save(notification);
    return notification;
  }

  async getSettings() {
    const settings = await this.settings.list();
    return settings[0] || { id: 'settings', language: 'en', theme: 'dark' };
  }

  async saveSettings(settings) {
    await this.settings.save(settings);
    return settings;
  }
}
