export class Report {
  constructor({ id, userId, description, category, priority, severity, tags = [], location = {}, files = [], status = 'Pending', ai = {}, createdAt = new Date().toISOString() }) {
    this.id = id || crypto.randomUUID();
    this.userId = userId;
    this.description = description;
    this.category = category;
    this.priority = priority;
    this.severity = severity;
    this.tags = tags;
    this.location = location;
    this.files = files;
    this.status = status;
    this.ai = ai;
    this.createdAt = createdAt;
  }
}
