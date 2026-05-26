import * as Path from 'node:path'

const rootDir = process.cwd().endsWith('server/db')
  ? Path.resolve(process.cwd(), '../..')
  : process.cwd()

export default {
  development: {
    client: 'sqlite3',
    useNullAsDefault: true,
    connection: {
      filename: Path.join(rootDir, 'server/db/dev.sqlite3'),
    },
    migrations: {
      directory: Path.join(rootDir, 'server/db/migrations'),
    },
    seeds: {
      directory: Path.join(rootDir, 'server/db/seeds'),
    },
    pool: {
      afterCreate: (conn, cb) => conn.run('PRAGMA foreign_keys = ON', cb),
    },
  },

  test: {
    client: 'sqlite3',
    useNullAsDefault: true,
    connection: {
      filename: ':memory:',
    },
    migrations: {
      directory: Path.join(rootDir, 'server/db/migrations'),
    },
    seeds: {
      directory: Path.join(rootDir, 'server/db/seeds'),
    },
    pool: {
      afterCreate: (conn, cb) => conn.run('PRAGMA foreign_keys = ON', cb),
    },
  },

  production: {
    client: 'sqlite3',
    useNullAsDefault: true,
    connection: {
      filename: Path.join(rootDir, 'server/db/prod.sqlite3'),
    },
    migrations: {
      directory: Path.join(rootDir, 'server/db/migrations'),
    },
    seeds: {
      directory: Path.join(rootDir, 'server/db/seeds'),
    },
    pool: {
      afterCreate: (conn, cb) => conn.run('PRAGMA foreign_keys = ON', cb),
    },
  },
}