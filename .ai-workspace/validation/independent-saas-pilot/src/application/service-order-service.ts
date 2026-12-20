import { NotFoundError } from "../domain/errors.js";
import {
  assertPermission,
  type AuthContext,
  type CreateServiceOrderInput,
  type ListServiceOrdersFilter,
  type ServiceOrder,
} from "../domain/service-order.js";

export interface ServiceOrderRepository {
  createWithAudit(params: {
    organizationId: string;
    createdByUserId: string;
    input: CreateServiceOrderInput;
  }): ServiceOrder;

  listByOrganization(
    organizationId: string,
    filter: ListServiceOrdersFilter,
  ): ServiceOrder[];

  findByIdAndOrganization(
    serviceOrderId: string,
    organizationId: string,
  ): ServiceOrder | null;
}

export class ServiceOrderService {
  private readonly repository: ServiceOrderRepository;

  constructor(repository: ServiceOrderRepository) {
    this.repository = repository;
  }

  public createServiceOrder(
    auth: AuthContext,
    input: CreateServiceOrderInput,
  ): ServiceOrder {
    assertPermission(auth.role, "service_order:create");
    return this.repository.createWithAudit({
      organizationId: auth.organizationId,
      createdByUserId: auth.userId,
      input,
    });
  }

  public listServiceOrders(
    auth: AuthContext,
    filter: ListServiceOrdersFilter,
  ): ServiceOrder[] {
    assertPermission(auth.role, "service_order:read");
    return this.repository.listByOrganization(auth.organizationId, filter);
  }

  public getServiceOrderById(
    auth: AuthContext,
    serviceOrderId: string,
  ): ServiceOrder {
    assertPermission(auth.role, "service_order:read");
    const order = this.repository.findByIdAndOrganization(
      serviceOrderId,
      auth.organizationId,
    );
    if (!order) {
      throw new NotFoundError("Ordem de serviço não encontrada.");
    }
    return order;
  }
}
