#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import * as dotenv from 'dotenv';
import { generateReply } from '../src/drafter.js';

dotenv.config();

program
  .name('ghost-reply')
  .description('generate authentic, human-sounding replies to comments')
  .version('1.0.0');

program
  .command('draft <comment>')
  .description('draft a reply to a fan comment')
  .option('-t, --tone <style>', 'how you want to sound (e.g., "chill, lowercase, thankful")', 'casual and friendly, short')
  .action(async (comment, options) => {
    console.log(chalk.blue.bold('\n👻 ghost-reply thinking...\n'));

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.log(chalk.red('❌ yo, you need an OPENAI_API_KEY in your .env file.'));
      process.exit(1);
    }

    try {
      const reply = await generateReply(comment, options.tone, apiKey);
      console.log(chalk.yellow('fan said: ') + chalk.gray(`"${comment}"`));
      console.log(chalk.green('you reply: ') + chalk.white.bold(reply));
      console.log(chalk.blue('\n(copied to clipboard in spirit. just highlight and paste.)\n'));
    } catch (err) {
      console.log(chalk.red(`\n❌ error: ${err.message}`));
    }
  });

program.parse();
