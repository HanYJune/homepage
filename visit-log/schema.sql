CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY,
  time INTEGER NOT NULL,
  ip TEXT, country TEXT, region TEXT, city TEXT, network TEXT, page TEXT, referrer TEXT
);
CREATE INDEX IF NOT EXISTS visits_ip_time ON visits (ip, time);
CREATE INDEX IF NOT EXISTS visits_time ON visits (time);
