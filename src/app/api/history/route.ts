import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth.server';
import { getHistoryByGroupId, getHistoryForExpense, getHistoryForSettlement } from '@/lib/services/history.service';
import { verifyGroupMembership } from '@/lib/services/group.service';
import { getExpenseById } from '@/lib/services/expense.service';
import { getSettlementById } from '@/lib/services/settlement.service';

export async function GET(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    let groupId = searchParams.get('groupId');
    const expenseId = searchParams.get('expenseId');
    const settlementId = searchParams.get('settlementId');

    if (!groupId && expenseId) {
      const expense = await getExpenseById(expenseId);
      if (expense) {
        groupId = expense.groupId;
      }
    }

    if (!groupId && settlementId) {
      const settlement = await getSettlementById(settlementId);
      if (settlement) {
        groupId = settlement.groupId;
      }
    }

    if (!groupId) {
      return NextResponse.json({ error: 'groupId parameter is required' }, { status: 400 });
    }

    // Authorization Check: Must be admin or group member
    const isMember = session.user.role === 'admin' || await verifyGroupMembership(groupId, session.user.id);
    if (!isMember) {
      return NextResponse.json({ error: 'Forbidden: You do not belong to this group' }, { status: 403 });
    }

    if (expenseId) {
      const history = await getHistoryForExpense(expenseId, groupId);
      return NextResponse.json(history);
    }

    if (settlementId) {
      const history = await getHistoryForSettlement(settlementId, groupId);
      return NextResponse.json(history);
    }

    const history = await getHistoryByGroupId(groupId);
    return NextResponse.json(history);
  } catch (error: any) {
    console.error('Error fetching history events:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
