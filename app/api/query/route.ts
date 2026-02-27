import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

function normalizeStatus(status: string): string {
  const s = status.toLowerCase()
  if (['accepted', 'admit', 'pass'].includes(s)) return 'admitted'
  if (['reject', 'rejected', 'fail'].includes(s)) return 'rejected'
  return s || 'interview'
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const mobile = searchParams.get('mobile')?.trim()
  const name = searchParams.get('name')?.trim()

  if (!mobile && !name) {
    return NextResponse.json(
      { success: false, errMsg: '缺少查询参数' },
      { status: 400 }
    )
  }

  try {
    // 1) 查询 admissions 表
    const admissions = await query<any[]>(
      'SELECT * FROM admissions WHERE mobile = ? OR name = ? ORDER BY updatedAt DESC LIMIT 1',
      [mobile || '', name || '']
    )

    if (admissions.length > 0) {
      const record = admissions[0]
      return NextResponse.json({
        success: true,
        data: {
          status: normalizeStatus(record.status),
          department: record.department,
          name: record.name,
          mobile: record.mobile
        }
      })
    }

    // 2) 回落到 signup 表
    const signups = await query<any[]>(
      'SELECT * FROM signup WHERE mobile = ? OR name = ? ORDER BY updatedAt DESC LIMIT 1',
      [mobile || '', name || '']
    )

    if (signups.length > 0) {
      const record = signups[0]
      return NextResponse.json({
        success: true,
        data: {
          status: normalizeStatus(record.status),
          department: record.firstChoice,
          firstChoice: record.firstChoice,
          name: record.name,
          mobile: record.mobile
        }
      })
    }

    // 3) 未找到
    return NextResponse.json({ success: true, data: null })
  } catch (error: any) {
    console.error('Query error:', error)
    return NextResponse.json(
      { success: false, errMsg: error.message || '查询失败' },
      { status: 500 }
    )
  }
}
