import mysql from 'mysql2/promise'

// 数据库连接池配置
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'aiu',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

// 通用查询函数
export async function query<T = any>(sql: string, params?: any[]): Promise<T[]> {
  try {
    const [rows] = await pool.execute(sql, params)
    return rows as T[]
  } catch (error) {
    console.error('Database query error:', error)
    throw error
  }
}

// 获取连接池（用于事务等复杂操作）
export async function getPool() {
  return pool
}

// 初始化数据库表结构（同步 PHP 版本的 schema）
export async function initDB() {
  try {
    // 创建 signup 表
    await query(`
      CREATE TABLE IF NOT EXISTS signup (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        name VARCHAR(64) NOT NULL,
        mobile VARCHAR(32) NOT NULL,
        wechat VARCHAR(64) DEFAULT NULL,
        birth DATE DEFAULT NULL,
        gender VARCHAR(8) DEFAULT NULL,
        political VARCHAR(32) DEFAULT NULL,
        college VARCHAR(128) NOT NULL,
        grade VARCHAR(32) NOT NULL,
        majorClass VARCHAR(128) DEFAULT NULL,
        firstChoice VARCHAR(32) DEFAULT NULL,
        secondChoice VARCHAR(32) DEFAULT NULL,
        adjustable TINYINT(1) DEFAULT 0,
        intro TEXT,
        other TEXT,
        avatarUrl VARCHAR(512) DEFAULT NULL,
        status VARCHAR(32) DEFAULT 'interview',
        openid VARCHAR(128) DEFAULT NULL,
        createdAt TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uk_mobile (mobile),
        KEY idx_name (name),
        KEY idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `)

    // 创建 admissions 表
    await query(`
      CREATE TABLE IF NOT EXISTS admissions (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        openid VARCHAR(128) DEFAULT NULL,
        name VARCHAR(64) DEFAULT NULL,
        mobile VARCHAR(32) NOT NULL,
        status VARCHAR(32) NOT NULL,
        department VARCHAR(32) DEFAULT NULL,
        createdAt TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uk_mobile (mobile),
        KEY idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `)

    console.log('Database tables initialized successfully')
  } catch (error) {
    console.error('Failed to initialize database:', error)
    throw error
  }
}

// 测试数据库连接
export async function testConnection(): Promise<boolean> {
  try {
    await pool.query('SELECT 1')
    return true
  } catch (error) {
    console.error('Database connection failed:', error)
    return false
  }
}
