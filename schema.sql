CREATE TABLE IF NOT EXISTS ballots (
  id TEXT PRIMARY KEY,
  received_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  version TEXT NOT NULL,
  votes TEXT NOT NULL CHECK(length(votes)=10 AND votes NOT GLOB '*[^DST]*')
);
CREATE VIEW IF NOT EXISTS daily AS
SELECT date(received_utc) AS day_utc, version, count(*) AS submissions,
  sum(10-length(replace(votes,'D',''))) AS default_votes,
  sum(10-length(replace(votes,'S',''))) AS skill_votes,
  sum(10-length(replace(votes,'T',''))) AS ties,
  round(avg(10-length(replace(votes,'S','')))*10,1) AS skill_pct_all
FROM ballots GROUP BY day_utc,version ORDER BY day_utc DESC;
CREATE VIEW IF NOT EXISTS by_question AS
WITH questions(number) AS (VALUES(1),(2),(3),(4),(5),(6),(7),(8),(9),(10))
SELECT version,number,CASE WHEN number%2 THEN 'Component' ELSE 'Full screen' END AS category,
  sum(substr(votes,number,1)='D') AS default_votes,
  sum(substr(votes,number,1)='S') AS skill_votes,
  sum(substr(votes,number,1)='T') AS ties
FROM ballots CROSS JOIN questions GROUP BY version,number ORDER BY version,number;
