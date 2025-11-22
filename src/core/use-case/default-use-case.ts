export interface DefaultUseCase<T,K> {
    execute(request: T): Promise<K>
}