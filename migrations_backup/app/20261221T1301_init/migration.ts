#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/a3db1b72f7b3170a82a4a77bc29e8be47a32372fec001ed83fd7d4fd49d9aef1/contract';
import endContract from '../../snapshots/a3db1b72f7b3170a82a4a77bc29e8be47a32372fec001ed83fd7d4fd49d9aef1/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
  unique,
} from '@prisma/orm-mysql/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        table: 'Category',
        columns: [
          col('description', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('name', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id']), unique(['name'], { name: 'Category_name_key' })],
      }),
      this.createTable({
        table: 'Challenge',
        columns: [
          col('categoryId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('createdAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('description', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('difficulty', 'varchar(191)', {
            notNull: true,
            default: lit('EASY'),
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('isActive', 'tinyint(1)', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'mysql/boolean@1' },
          }),
          col('points', 'int', {
            notNull: true,
            default: lit(100),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('title', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'Competition',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('description', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('endDate', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('startDate', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('status', 'varchar(191)', {
            notNull: true,
            default: lit('UPCOMING'),
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('title', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'Score',
        columns: [
          col('competitionId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('points', 'int', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('updatedAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['userId', 'competitionId'], { name: 'Score_userId_competitionId_key' }),
        ],
      }),
      this.createTable({
        table: 'Submission',
        columns: [
          col('answer', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('challengeId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('competitionId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('isCorrect', 'tinyint(1)', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'mysql/boolean@1' },
          }),
          col('submittedAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'int', { notNull: true, codecRef: { codecId: 'mysql/int@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'User',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('email', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('name', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('password', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('role', 'varchar(191)', {
            notNull: true,
            default: lit('STUDENT'),
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('updatedAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('username', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['email'], { name: 'User_email_key' }),
          unique(['username'], { name: 'User_username_key' }),
        ],
      }),
      this.createIndex({
        table: 'Challenge',
        index: 'Challenge_categoryId_idx_15c304f2',
        columns: ['categoryId'],
      }),
      this.createIndex({
        table: 'Score',
        index: 'Score_competitionId_idx_53fccd3b',
        columns: ['competitionId'],
      }),
      this.createIndex({ table: 'Score', index: 'Score_userId_idx_a489d58a', columns: ['userId'] }),
      this.createIndex({
        table: 'Submission',
        index: 'Submission_challengeId_idx_73b8115d',
        columns: ['challengeId'],
      }),
      this.createIndex({
        table: 'Submission',
        index: 'Submission_competitionId_idx_53fccd3b',
        columns: ['competitionId'],
      }),
      this.createIndex({
        table: 'Submission',
        index: 'Submission_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        table: 'Challenge',
        name: 'Challenge_categoryId_fkey',
        columns: ['categoryId'],
        references: { table: 'Category', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'Score',
        name: 'Score_competitionId_fkey',
        columns: ['competitionId'],
        references: { table: 'Competition', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'Score',
        name: 'Score_userId_fkey',
        columns: ['userId'],
        references: { table: 'User', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'Submission',
        name: 'Submission_challengeId_fkey',
        columns: ['challengeId'],
        references: { table: 'Challenge', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'Submission',
        name: 'Submission_competitionId_fkey',
        columns: ['competitionId'],
        references: { table: 'Competition', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'Submission',
        name: 'Submission_userId_fkey',
        columns: ['userId'],
        references: { table: 'User', columns: ['id'] },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
