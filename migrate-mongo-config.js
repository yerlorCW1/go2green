module.exports = {
  mongodb: {
    url: 'mongodb://127.0.0.1:27017', // ✅ Use 127.0.0.1 instead of ::1
    databaseName: 'your-db-name',
    // ✅ Remove deprecated options:
    // options: {
    //   useNewUrlParser: true,
    //   useUnifiedTopology: true
    // }
  },
  migrationsDir: 'migrations',
  changelogCollectionName: 'changelog',
  migrationFileExtension: '.ts'
};
/**
 * @param db {import('mongodb').Db}
 * @param client {import('mongodb').MongoClient}
 * @returns {Promise<void>}
 */
module.exports = {
  async up(db, client) {
    // TODO write your migration here.
    // See https://github.com/seppevs/migrate-mongo#up
  } ,
  async down(db, client) {
    // TODO write the statements to rollback your migration (if possible)        
    // See https://github.com/seppevs/migrate-mongo#down  
  }
};