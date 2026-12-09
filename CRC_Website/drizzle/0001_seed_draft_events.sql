-- One-off: load the original placeholder events as unpublished drafts so admins have something to edit.
INSERT INTO `events` (`title`, `description`, `published`) VALUES
  ('Revival Conference', 'A weekend of worship, preaching and prayer for revival.', 0),
  ('Baptism Sunday', 'Celebrate with those taking the step of water baptism.', 0),
  ('Community Outreach Day', 'Serving families in Newcastle with food, prayer and care.', 0);
