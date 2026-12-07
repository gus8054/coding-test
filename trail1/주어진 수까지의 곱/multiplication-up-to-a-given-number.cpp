#include <bits/stdc++.h>
using namespace std;

int main() {
    // Please write your here.
    int a, b;
    cin >> a >> b;
    long long result = 1;
    for(int i = a; i <= b; i++){
        result *= i;
    }
    cout << result;
    return 0;
}