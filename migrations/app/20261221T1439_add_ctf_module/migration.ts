#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/0eaee099218cb1c8c65e99404769a7e5a2f1775afa0378c643144cd2b65ae9f4/contract';
import endContract from '../../snapshots/0eaee099218cb1c8c65e99404769a7e5a2f1775afa0378c643144cd2b65ae9f4/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a92212a006ac2b753fc5e91ce43079393f50fffdaa084936712fd0e88d650c11/contract';
import startContract from '../../snapshots/a92212a006ac2b753fc5e91ce43079393f50fffdaa084936712fd0e88d650c11/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  primaryKey,
  sql,
  unique,
} from '@prisma/orm-mysql/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        table: 'Hint',
        columns: [
          col('challengeId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('position', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('text', 'text', { notNull: true, codecRef: { codecId: 'mysql/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['challengeId', 'position'], { name: 'Hint_challengeId_position_key' }),
        ],
      }),
      this.createTable({
        table: 'HintUnlock',
        columns: [
          col('hintId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('penalty', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('unlockedAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['userId', 'hintId'], { name: 'HintUnlock_userId_hintId_key' }),
        ],
      }),
      this.createTable({
        table: 'Solve',
        columns: [
          col('challengeId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('pointsAwarded', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('solvedAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['userId', 'challengeId'], { name: 'Solve_userId_challengeId_key' }),
        ],
      }),
      this.addColumn({
        table: 'Challenge',
        column: col('assetName', 'varchar(191)', {
          codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
        }),
      }),
      this.addColumn({
        table: 'Challenge',
        column: col('flagHash', 'varchar(191)', {
          codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
        }),
      }),
      this.addColumn({
        table: 'Challenge',
        column: col('slug', 'varchar(191)', {
          codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
        }),
      }),
      this.addColumn({
        table: 'Challenge',
        column: col('updatedAt', 'datetime(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addUnique({ table: 'Challenge', name: 'Challenge_slug_key', columns: ['slug'] }),
      this.createIndex({
        table: 'Hint',
        index: 'Hint_challengeId_idx_73b8115d',
        columns: ['challengeId'],
      }),
      this.createIndex({
        table: 'HintUnlock',
        index: 'HintUnlock_hintId_idx_8d61de4b',
        columns: ['hintId'],
      }),
      this.createIndex({
        table: 'HintUnlock',
        index: 'HintUnlock_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        table: 'Solve',
        index: 'Solve_challengeId_idx_73b8115d',
        columns: ['challengeId'],
      }),
      this.createIndex({ table: 'Solve', index: 'Solve_userId_idx_a489d58a', columns: ['userId'] }),
      this.addForeignKey({
        table: 'Hint',
        name: 'Hint_challengeId_fkey',
        columns: ['challengeId'],
        references: { table: 'Challenge', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'HintUnlock',
        name: 'HintUnlock_hintId_fkey',
        columns: ['hintId'],
        references: { table: 'Hint', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'HintUnlock',
        name: 'HintUnlock_userId_fkey',
        columns: ['userId'],
        references: { table: 'User', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'Solve',
        name: 'Solve_challengeId_fkey',
        columns: ['challengeId'],
        references: { table: 'Challenge', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'Solve',
        name: 'Solve_userId_fkey',
        columns: ['userId'],
        references: { table: 'User', columns: ['id'] },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
