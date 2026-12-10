import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Connection } from 'mongoose';
// Aula 37: Health Check. Depois do deploy, quem chama GET /status
// (você, o balanceador, um monitor) descobre se a API está viva
// e se o banco responde. Rota pública e SEM segredos na resposta.
@ApiTags('status')
@Controller('status')
export class StatusController {
  constructor(
    @InjectConnection()
    private readonly connection: Connection,
  ) {}
  @Get()
  @ApiOperation({
    summary: 'Health check: API no ar e banco conectado?',
  })
  verificar() {
    // readyState 1 = conectado (0 desconectado, 2 conectando).
    const conectado = this.connection.readyState === 1;
    const corpo = {
      status: conectado ? 'ok' : 'erro',
      database: conectado ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
      version: process.env.APP_VERSION ?? 'desconhecida',
    };
    // 503: um monitor ou balanceador entende que NÃO deve
    // mandar tráfego para esta instância.
    if (!conectado) {
      throw new ServiceUnavailableException(corpo);
    }
    return corpo;
  }
}
