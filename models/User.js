export class User {
  constructor({ id, name, email, password, phone = '', coins = 120, level = 1, experience = 0, avatar = '', badges = [], achievements = [], reports = 0, acceptedReports = 0, rejectedReports = 0, completedReports = 0, bookmarks = [], savedReports = [], rank = 1 }) {
    this.id = id || crypto.randomUUID();
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.coins = coins;
    this.level = level;
    this.experience = experience;
    this.avatar = avatar;
    this.badges = badges;
    this.achievements = achievements;
    this.reports = reports;
    this.acceptedReports = acceptedReports;
    this.rejectedReports = rejectedReports;
    this.completedReports = completedReports;
    this.bookmarks = bookmarks;
    this.savedReports = savedReports;
    this.rank = rank;
  }
}
