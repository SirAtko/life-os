import * as chrono from 'chrono-node';

export interface ParsedEvent {
  title: string;
  startAt: Date;
  endAt: Date;
  location?: string;
  description?: string;
}

export interface ParsedTask {
  title: string;
  dueAt?: Date;
  notes?: string;
  tags?: string[];
}

export class NaturalLanguageParser {
  static parseEvent(text: string): ParsedEvent | null {
    try {
      const results = chrono.parse(text);
      if (results.length === 0) return null;

      const result = results[0];
      const startAt = result.start.date();
      const endAt = result.end ? result.end.date() : new Date(startAt.getTime() + 60 * 60 * 1000); // Default 1 hour

      // Extract location (after @ symbol)
      const locationMatch = text.match(/@\s*([^\s]+)/);
      const location = locationMatch ? locationMatch[1] : undefined;

      // Extract title (remove date/time and location parts)
      let title = text
        .replace(result.text, '')
        .replace(/@\s*[^\s]+/, '')
        .trim();

      if (!title) {
        title = 'Untitled Event';
      }

      return {
        title,
        startAt,
        endAt,
        location,
      };
    } catch (error) {
      console.error('Error parsing event:', error);
      return null;
    }
  }

  static parseTask(text: string): ParsedTask | null {
    try {
      // Check for due date/time
      const results = chrono.parse(text);
      let dueAt: Date | undefined;
      let cleanText = text;

      if (results.length > 0) {
        const result = results[0];
        dueAt = result.start.date();
        cleanText = text.replace(result.text, '').trim();
      }

      // Extract tags (words starting with #)
      const tagMatches = cleanText.match(/#(\w+)/g);
      const tags = tagMatches ? tagMatches.map(tag => tag.slice(1)) : undefined;

      // Remove tags from title
      const title = cleanText.replace(/#\w+/g, '').trim();

      if (!title) {
        return null;
      }

      return {
        title,
        dueAt,
        tags,
      };
    } catch (error) {
      console.error('Error parsing task:', error);
      return null;
    }
  }

  static parseQuickAdd(text: string): ParsedEvent | ParsedTask | null {
    // Try parsing as event first
    const event = this.parseEvent(text);
    if (event) return event;

    // Try parsing as task
    const task = this.parseTask(text);
    if (task) return task;

    return null;
  }
}
