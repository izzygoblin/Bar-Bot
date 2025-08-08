# Overview

This is a Discord bot built using Discord.js v14, designed with a modular architecture for easy extensibility and maintenance. The bot supports both slash commands and legacy prefix commands, providing basic functionality like ping/pong responses and help information. It features comprehensive logging, error handling, and a clean separation of concerns through handlers for commands and events.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Bot Framework Architecture
The application uses Discord.js v14 as the primary framework for Discord API interaction. The bot is structured with a modular design pattern that separates concerns into distinct handlers and utilities.

## Command System Design
The bot implements a dual command system supporting both modern slash commands and legacy prefix commands. Commands are dynamically loaded from the `commands/` directory using a command handler that automatically registers any properly structured command files. Each command module exports a `data` property containing the slash command configuration and an `execute` function for command logic.

## Event-Driven Architecture
The system uses an event-driven approach where Discord events are handled through separate event modules in the `events/` directory. The event handler automatically loads and registers all event listeners, supporting both one-time (`once`) and persistent (`on`) event bindings. Key events include client ready state, interaction handling, and message processing.

## Configuration Management
Environment-based configuration is centralized in `config.js`, which loads settings from environment variables with fallback defaults. The configuration includes validation logic to ensure required variables are present before bot initialization.

## Error Handling Strategy
The application implements comprehensive error handling at multiple levels:
- Global process-level handlers for unhandled rejections and uncaught exceptions
- Command-level try-catch blocks with graceful error responses to users
- Logging integration for all error scenarios

## Logging Infrastructure
A custom logging utility provides structured logging with multiple output targets:
- Console output with color-coded log levels
- File-based logging with daily log rotation
- Timestamp formatting and message structuring
- Support for logging complex objects and error stack traces

## File Structure Organization
```
├── commands/          # Slash command modules
├── events/           # Discord event handlers  
├── handlers/         # Command and event loading logic
├── utils/           # Utility modules (logging)
├── logs/            # Generated log files
├── config.js        # Environment configuration
└── index.js         # Main application entry point
```

# External Dependencies

## Discord API Integration
- **discord.js v14.21.0**: Primary framework for Discord bot functionality, providing WebSocket connections, API wrappers, and event handling
- **Discord Gateway**: Real-time event streaming for guild messages, interactions, and member updates
- **Discord Slash Commands API**: Modern command interface registration and handling

## Node.js Runtime Dependencies
- **dotenv**: Environment variable loading from `.env` files (implied usage in config)
- **fs/path**: Native Node.js modules for file system operations and path manipulation

## Environment Variables
- **DISCORD_TOKEN**: Bot authentication token (required)
- **CLIENT_ID**: Discord application client ID (required)  
- **GUILD_ID**: Optional guild-specific command registration
- **PREFIX**: Legacy command prefix (defaults to '!')
- **NODE_ENV**: Environment designation (defaults to 'development')

## External Services
- **Discord Platform**: Complete dependency on Discord's infrastructure for bot hosting and API access
- **Discord Developer Portal**: Required for bot registration, token generation, and permission management